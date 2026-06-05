CREATE TABLE IF NOT EXISTS users (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    email varchar(150) NOT NULL UNIQUE,
    password text NOT NULL,
    role varchar(20) NOT NULL CONSTRAINT chk_valid_role CHECK (role IN ('job_seeker', 'company')),
    created_at timestamptz DEFAULT NOW(),
    updated_at timestamptz DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS job_seeker_profiles (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL UNIQUE REFERENCES users (id) ON DELETE CASCADE,
    first_name varchar(80) NOT NULL,
    last_name varchar(80),
    current_title varchar(120),
    bio text,
    city varchar(100),
    country varchar(100),
    date_of_birth date,
    profile_picture_url text,
    resume_url text,
    linkedin_url text,
    github_url text,
    portfolio_url text,
    education jsonb NOT NULL DEFAULT '[]',
    experience jsonb NOT NULL DEFAULT '[]',
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS company_profiles (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id uuid NOT NULL UNIQUE REFERENCES users (id) ON DELETE CASCADE,
    company_name varchar(150) NOT NULL,
    industry varchar(100),
    website_url text,
    founded_year int,
    description text,
    logo_url text,
    city varchar(100),
    state varchar(100),
    country varchar(100),
    phone varchar(30),
    hr_email varchar(150),
    support_email varchar(150),
    linkedin_url text,
    twitter_url text,
    facebook_url text,
    instagram_url text,
    github_url text,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS skills (
    id bigserial PRIMARY KEY,
    name varchar(80) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS job_seeker_skills (
    id bigserial PRIMARY KEY,
    job_seeker_profile_id uuid NOT NULL REFERENCES job_seeker_profiles (id) ON DELETE CASCADE,
    skill_id bigint NOT NULL REFERENCES skills (id) ON DELETE CASCADE,
    UNIQUE (job_seeker_profile_id, skill_id)
);

CREATE TABLE IF NOT EXISTS jobs (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    company_profile_id uuid NOT NULL REFERENCES company_profiles (id) ON DELETE CASCADE,
    title varchar(150) NOT NULL,
    category varchar(100),
    job_type varchar(50) CHECK (
        job_type IN (
            'full_time',
            'part_time',
            'contract',
            'internship',
            'freelance'
        )
    ),
    work_mode varchar(50) CHECK (work_mode IN ('onsite', 'remote', 'hybrid')),
    experience_level varchar(50) CHECK (
        experience_level IN ('entry', 'mid', 'senior', 'lead')
    ),
    city varchar(100),
    country varchar(100),
    salary_min int CHECK (salary_min >= 0),
    salary_max int CHECK (salary_max >= 0),
    salary_period varchar(30) CHECK (salary_period IN ('monthly', 'yearly', 'hourly')),
    description text NOT NULL,
    requirements text,
    benefits text,
    status varchar(20) NOT NULL DEFAULT 'draft' CHECK (
        status IN ('draft', 'published', 'closed', 'archived')
    ),
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CHECK (
        salary_min IS NULL
        OR salary_max IS NULL
        OR salary_min <= salary_max
    )
);

CREATE TABLE IF NOT EXISTS job_required_skills (
    id bigserial PRIMARY KEY,
    job_id uuid NOT NULL REFERENCES jobs (id) ON DELETE CASCADE,
    skill_id bigint NOT NULL REFERENCES skills (id) ON DELETE CASCADE,
    UNIQUE (job_id, skill_id)
);

CREATE TABLE IF NOT EXISTS applications (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    job_id uuid NOT NULL REFERENCES jobs (id) ON DELETE CASCADE,
    job_seeker_profile_id uuid NOT NULL REFERENCES job_seeker_profiles (id) ON DELETE CASCADE,
    cover_letter text NOT NULL,
    status varchar(30) NOT NULL DEFAULT 'pending' CHECK (
        status IN (
            'pending',
            'reviewing',
            'shortlisted',
            'rejected',
            'hired',
            'withdrawn'
        )
    ),
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    UNIQUE (job_id, job_seeker_profile_id)
);

CREATE TABLE IF NOT EXISTS saved_jobs (
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    job_id uuid NOT NULL REFERENCES jobs (id) ON DELETE CASCADE,
    job_seeker_profile_id uuid NOT NULL REFERENCES job_seeker_profiles (id) ON DELETE CASCADE,
    created_at timestamptz NOT NULL DEFAULT NOW(),
    updated_at timestamptz NOT NULL DEFAULT NOW(),
    UNIQUE (job_id, job_seeker_profile_id)
);

-- Create Indexes:
CREATE INDEX IF NOT EXISTS idx_job_seeker_profiles_user_id ON job_seeker_profiles (user_id);

CREATE INDEX IF NOT EXISTS idx_company_profiles_user_id ON company_profiles (user_id);

CREATE INDEX IF NOT EXISTS idx_jobs_company_profile_id ON jobs (company_profile_id);

CREATE INDEX IF NOT EXISTS idx_jobs_status ON jobs (status);

CREATE INDEX IF NOT EXISTS idx_jobs_category ON jobs (category);

CREATE INDEX IF NOT EXISTS idx_jobs_job_type ON jobs (job_type);

CREATE INDEX IF NOT EXISTS idx_jobs_work_mode ON jobs (work_mode);

CREATE INDEX IF NOT EXISTS idx_jobs_created_at ON jobs (created_at);

CREATE INDEX IF NOT EXISTS idx_job_seeker_skills_profile_id ON job_seeker_skills (job_seeker_profile_id);

CREATE INDEX IF NOT EXISTS idx_job_seeker_skills_skill_id ON job_seeker_skills (skill_id);

CREATE INDEX IF NOT EXISTS idx_job_required_skills_job_id ON job_required_skills (job_id);

CREATE INDEX IF NOT EXISTS idx_job_required_skills_skill_id ON job_required_skills (skill_id);

CREATE INDEX IF NOT EXISTS idx_applications_job_id ON applications (job_id);

CREATE INDEX IF NOT EXISTS idx_applications_job_seeker_profile_id ON applications (job_seeker_profile_id);

CREATE INDEX IF NOT EXISTS idx_applications_status ON applications (status);

CREATE INDEX IF NOT EXISTS idx_saved_jobs_job_seeker_profile_id ON saved_jobs (job_seeker_profile_id);