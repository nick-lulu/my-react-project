#!groovy
@Library(['cicd-pipeline', 'cop-pipeline-configuration@c4c-ncp', 'cop-pipeline-step'])
def appId = "c4c-npc-react-project-template"
def config = [
    profile : [
        teamcommon     : 'team/feeds/c4c/common.groovy',
        domain         : 'team/feeds/c4c/common-pym.groovy',
        stackcommon    : 'team/feeds/c4c/common-s3.groovy',
    ],
    application: [
        name: appId,
    ],
    additionalStashes : [
        buildFragment: [
            includes: "dist/"
        ],
    ],
    cache: [
        strategy: 'mountAsDockerVolume',
        tool: 'npm'
    ],
    buildFlow: [
        PULL_REQUEST : [],
        DEVELOPMENT : ["Build", "Compile"],
        RELEASE : [],
    ],
    branchMatcher: [
        RELEASE: ['main'],
        DEVELOPMENT: ['^(?!main$).*$']
    ],
    build: [
        image    : "node:16",
        cmd      : "npm install && npm run build:test",
    ],
    qma: [ configFile: 'quality-config.yaml' ],
    deploymentEnvironment: [
        test: [
            deployFlow: [
                DEVELOPMENT    : ['S3Publish']
            ],
            aws: [
                    region : "cn-northwest-1"
            ],
            s3 : [
                    bucket: "c4c-ncp-react-project-temaplte",
                    target: "",
                    source: "dist"
            ]
        ]
    ]
]

node {
    config = mergeConfiguration(config)
}

s3PublishPipeline(config)